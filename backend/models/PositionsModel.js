const{model}=require('mongoose');
const { PositionsSchema}=require('../schemas/PositionsSchema');

const PositionModel=new model("positions", PositionsSchema);

module.exports={PositionModel};




