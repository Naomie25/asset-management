const Material = require('./Material');
const Entity = require('./Entity');
const Assignment = require('./Assignment');

// Associations
Assignment.belongsTo(Material, { foreignKey: 'material_id' });
Assignment.belongsTo(Entity, { foreignKey: 'entity_id' });
Material.hasMany(Assignment, { foreignKey: 'material_id' });
Entity.hasMany(Assignment, { foreignKey: 'entity_id' });

module.exports = { Material, Entity, Assignment };
