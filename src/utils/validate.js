export const checkValidation=(email,password,name)=>{
    const emailCheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const passwordCheck=/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password);
    const nameCheck=/^[a-zA-Z\xC0-\uFFFF]+([ '-][a-zA-Z\xC0-\uFFFF]+)*$/.test(name);
    if(!nameCheck) return "Name is not valid";
    if(!emailCheck) return "EmailId is not valid";
    if(!passwordCheck) return "PassWord is not valid";
    
    return null;

}