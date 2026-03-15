const { Material, Assignment, Entity } = require('../models');

const getAll = async () => {
  const materials = await Material.findAll({
    include: [
      {
        model: Assignment,
        where: { end_date: null },
        required: false,
        include: [{ model: Entity, attributes: ['id', 'name', 'type'] }],
      },
    ],
  });
  return materials;
};

const getById = async (id) => {
  const material = await Material.findByPk(id);
  if (!material) throw new Error('Material not found');
  return material;
};

const create = async (data) => {
  return await Material.create(data);
};

const update = async (id, data) => {
  const material = await getById(id);
  await material.update(data);
  return material;
};

const remove = async (id) => {
  const material = await getById(id);
  await material.destroy();
};

module.exports = { getAll, getById, create, update, remove };
