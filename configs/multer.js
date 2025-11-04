import multer from 'multer'; // 6:54:12


const storage = multer.diskStorage({})

const upload = multer({ storage })

export default upload