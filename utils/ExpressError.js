class ExpressError extends Error{
    constructor (statusCode,message){
        super();
        this.statusCode=statusCode;
        this.messageCode=message;
    }
}
module.exports=ExpressError;