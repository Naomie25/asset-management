const { Entity } = require('../models');

const getAll = async (type) => {
  const where = type ? { type } : {};
  return await Entity.findAll({ where });
};

const getById = async (id) => {
  const entity = await Entity.findByPk(id);
  if (!entity) throw new Error('Entity not found');
  return entity;
};

const create = async (data) => {
  return await Entity.create(data);
};

const update = async (id, data) => {
  const entity = await getById(id);
  await entity.update(data);
  return entity;
};

const remove = async (id) => {
  const entity = await getById(id);
  await entity.destroy();
};

module.exports = { getAll, getById, create, update, remove };
