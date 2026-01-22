const multer = require('multer');
const crypto = require('crypto');
const path = require('path');


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images/upload')
  },
  filename: function (req, file, cd) {
    crypto.randomBytes(12, function(error, name){
      const fn = name.toString('hex')+path.extname(file.originalname);
      cd(null, fn)
    })

    
  }
})

const upload = multer({ storage: storage })




module.exports = upload;