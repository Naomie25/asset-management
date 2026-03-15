const { Assignment, Entity, Material } = require('../models');

const assign = async ({ material_id, entity_id, start_date }) => {
  // Check if material is already assigned
  const existing = await Assignment.findOne({
    where: { material_id, end_date: null },
  });
  if (existing) throw new Error('Material is already assigned. Unassign it first.');

  const assignment = await Assignment.create({ material_id, entity_id, start_date });

  // Update material status
  await Material.update({ status: 'Assigned' }, { where: { id: material_id } });

  return assignment;
};

const unassign = async (id) => {
  const assignment = await Assignment.findByPk(id);
  if (!assignment) throw new Error('Assignment not found');
  if (assignment.end_date) throw new Error('Assignment is already closed');

  await assignment.update({ end_date: new Date().toISOString().split('T')[0] });

  // Update material status
  await Material.update({ status: 'Available' }, { where: { id: assignment.material_id } });

  return assignment;
};

const getHistory = async (material_id) => {
  return await Assignment.findAll({
    where: { material_id },
    include: [{ model: Entity }],
    order: [['start_date', 'DESC']],
  });
};

const getCurrent = async (material_id) => {
  return await Assignment.findOne({
    where: { material_id, end_date: null },
    include: [{ model: Entity }],
  });
};

module.exports = { assign, unassign, getHistory, getCurrent };
