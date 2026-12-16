const handleError = (res,error)=>{
    if(error.name === 'ValidationError')
        {
            return res.status(400).json({
                success:false,
                message:error.message
            });
        }
        // Handle invalid ObjectId error
        if(error.name === 'CastError')
        {
            return res.status(400).json({
                success:false,
                message:'Invalid ID format'
            });
        }

         // Duplicate key error
            if (error.code === 11000) {
                return res.status(409).json({
                    success: false,
                    message: 'Duplicate value already exists'
                });
            }

        // Other server errors
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });

}

export default handleError;