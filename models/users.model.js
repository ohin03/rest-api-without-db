const { v4 : uuidv4 } = require('uuid');
const users = [
    {
        id: uuidv4(),
        username: "Nur Foisal Ohin",
        email: "cccddd@gmail.com",
    },
    {
        id: uuidv4(),
        username: "Tamanna Akter",
        email: "aabbnn@gmail.com",
    },
];

module.exports = users;