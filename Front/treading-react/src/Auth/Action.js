import axios from "axios"
import * as types from "./ActionType";

export const register=(userData)=>async(dispatch)=>{
    dispatch({type:types.REGISTER_REQUEST});
    const baseUrl="http://localhost:5454";


    try{
        const response = await axios.post(`${baseUrl}/auth/signup`,userData);
        const user=response.data;
        console.log(user);
        dispatch({type:types.REGISTER_SUCCESS,payload:user.jwt});
        localStorage.setItem("jwt",user.jwt)
    }catch(error){
        dispatch({type:types.REGISTER_FAILURE,payload:error.message})
        console.log(error);
    }
};

export const login=(userData)=>async(dispatch)=>{
    dispatch({type:types.LOGIN_REQUEST})
    const baseUrl="http://localhost:5454"


    try{
        const response = await axios.post(`${baseUrl}/auth/signin`,userData.data);
        const user=response.data;
        console.log(user);
        dispatch({type:types.LOGIN_SUCCESS,payload:user.jwt})
        localStorage.setItem("jwt",user.jwt);
        userData.navigate("/")
    }catch(error){
        dispatch({type:types.LOGIN_FAILURE,payload:error.message})
        console.log(error);
    }
}

export const getUser=(jwt)=>async(dispatch)=>{
    dispatch({type:types.GET_USER_REQUEST})
    const baseUrl="http://localhost:5454"


    try{
        const response = await axios.get(`${baseUrl}/api/users/profile`,{
            headers:{
                Authorization:`Bearer ${jwt}`
            }
            });
        const user=response.data;
        console.log(user);
        dispatch({type:types.GET_USER_SUCCESS,payload:user})
    }catch(error){
        dispatch({type:types.GET_USER_FAILURE,payload:error.message})
        console.log(error);
    }
};

export const logout = () => (dispatch) =>{
    localStorage.clear()
    dispatch({type: types.LOGOUT});
};
export const enableTwoStepAuthentication = ({ jwt, verificationType = "EMAIL" }) => async (dispatch) => {
    dispatch({ type: types.ENABLE_TWO_STEP_AUTHENTICATION_REQUEST });
    try {
        const response = await axios.post(
            `http://localhost:5454/api/users/verification/${verificationType}/send-otp`, 
            null, 
            { headers: { Authorization: `Bearer ${jwt}` } }
        );
        console.log("Send OTP sucess:", response.data);
        dispatch({ type: types.ENABLE_TWO_STEP_AUTHENTICATION_SUCCESS });
    } catch (error) {
        dispatch({ type: types.ENABLE_TWO_STEP_AUTHENTICATION_FAILURE, payload: error.message });
    }
};

export const verifyTwoStepAuthentication = ({ otp, jwt }) => async (dispatch) => {
    dispatch({ type: types.VERYFY_OTP_REQUEST });
    try {
        const response = await axios.patch(
            `http://localhost:5454/api/users/enable-two-factor/verify-otp/${otp}`, 
            null, 
            { headers: { Authorization: `Bearer ${jwt}` } }
        );
        
        console.log("ENABLED 2FA SUCCESSFULLY:", response.data);
        
        dispatch({ type: types.VERYFY_OTP_SUCCESS, payload: response.data });
        dispatch({ type: types.GET_USER_SUCCESS, payload: response.data });
        
    } catch (error) {
        dispatch({ type: types.VERYFY_OTP_FAILURE, payload: error.message });
    }
};