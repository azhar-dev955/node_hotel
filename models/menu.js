const mongoos = require('mongoose');

const menuItemSchema = new mongoos.Schema({
    name:{
        type: String,
        required:true
    },
    price:{

    type: Number,
    required:true
    },
    taste:{
        type: String,
        enum:['sweet','spicy','sour'],
        required:true
    },
    is_drink:{
        type:Boolean,
        default:false
    }
})

const MenuItem = mongoos.model("MenuItem",menuItemSchema);
module.exports = MenuItem;