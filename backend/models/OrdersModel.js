const{model}=require('mongoose');
const {OrdersSchema}=require('../schemas/OrdersSchema');

const OrderModel=new model("orders", OrdersSchema);

module.exports={OrderModel};

