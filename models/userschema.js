const mongoose = require('mongoose');
let userschema = new mongoose.Schema({
    username:{
        type:String
    },
    useremail:{
        type:String
    },
    userpassword:{
        type:String
    },  
    userrole:{
        type:String
    },
    userenrollment:{
        type:String
    },  
    usermobile:{
        type:String
    }
});

const user = mongoose.model('user', userschema);
module.exports = user;