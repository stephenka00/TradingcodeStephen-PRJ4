import axios from "axios";
import * as types from "./ActionTypes"
import api from "../../config/api";


export const getUserWallet = (jwt) => async (dispatch)=>{
    dispatch({type:types.GET_USER_WALLET_REQUEST});
    try{
        const response = await api.get("/api/wallet",{
            headers:{
                Authorization: `Bearer ${jwt}`,
            },
        });
        dispatch({
            type: types.GET_USER_WALLET_SUCCESS,
            payload: response.data,
        });
        console.log("user wallet",response.data);
    }catch(error){
        console.log(error);
        dispatch({
            type: types.GET_USER_WALLET_FAILURE,
            error: error.message,
        });
    }
};

export const getWalletTransactions = ({jwt}) => async (dispatch) => {
    dispatch({type:types.GET_WALLET_TRANSACTION_REQUEST});

    try{
        const response = await api.get("/api/transaction",{
            headers: {
                Authorization: `Bearer ${jwt}`,
            },
        });
        dispatch({
            type:types.GET_WALLET_TRANSACTION_SUCCESS,
            payload:response.data,
        });
        console.log("wallet transaction",response.data);
    }catch(error){
        console.log(error);
        dispatch({
            type:types.GET_WALLET_TRANSACTION_FAILURE,
            error:error.message,
        });
    }
};

export const depositMoney = ({jwt,orderId,paymentId,navigate})=> async (dispatch) => {
    dispatch({type:types.DEPOSIT_MONEY_REQUEST});
    console.log("----",orderId,paymentId)
    try{
        const response =await api.put(`/api/wallet/deposit`,null,{
            params:{
                order_id:orderId,
                payment_id:paymentId,
            },
            headers:{
                Authorization:`Bearer ${jwt}`,
            },
        });
        dispatch({
            type:types.DEPOSIT_MONEY_SUCCESS,
            payload:response.data,
        });
        navigate("/wallet")
        console.log(response.data);
    }catch(error){
        console.error(error);
        dispatch({
            type:types.DEPOSIT_MONEY_FAILURE,
            error:error.message,
        });
    }
};

export const paymentHandler = ({jwt,amount,paymentMethod}) => async(dispatch) => {
    dispatch({type:types.DEPOSIT_MONEY_REQUEST});
    try{
        const response = await api.post(`/api/payment/${paymentMethod}/amount/${amount}`,
            null,
            {
                headers:{
                    Authorization:`Bearer ${jwt}`,
                },
            }
        );
        window.location.href =response.data.payment_url;
        // dispatch({
        //     type:types.DEPOSIT_MONEY_SUCCESS,
        //     payload: response.data,
        // });
    }catch (error){
        console.log("error",error);
        dispatch({
            type:types.DEPOSIT_MONEY_FAILURE,
            error:error.message,
        });
    }
};

export const transferMoney = ({jwt,walletId,reqData})=>async(dispatch) =>{
    dispatch({type:types.TRANSFER_MONEY_REQUEST});
    try{
        const response = await api.put(`/api/wallet/${walletId}/transfer`,
            reqData,
            {
                headers:{
                    Authorization: `Bearer ${jwt}`,
                },
            }
        );
        dispatch({
            type:types.TRANSFER_MONEY_SUCCESS,
            payload:response.data,
        });
        console.log("tranfer money sent",response.data)
    }catch(error){
        dispatch({
            type:types.TRANSFER_MONEY_FAILURE,
            error:error.message,
        });
    }
};
export const depositMoneyStripe =
({jwt,sessionId,navigate}) =>
async(dispatch)=>{

    dispatch({
        type: types.DEPOSIT_MONEY_REQUEST
    });

    try{

        const response = await api.put(
            "/api/wallet/stripe/deposit",
            null,
            {
                params:{
                    session_id: sessionId
                },
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            }
        );

        dispatch({
            type: types.DEPOSIT_MONEY_SUCCESS,
            payload: response.data,
        });

        navigate("/wallet");
        console.log(response.data)
    }catch(error){

        dispatch({
            type: types.DEPOSIT_MONEY_FAILURE,
            error:error.message
        });

    }
}