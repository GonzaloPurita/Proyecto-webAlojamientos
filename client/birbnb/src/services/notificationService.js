import axios from 'axios';

const API_BASE_URL = 'https://birbnb-ktw2.onrender.com'
const URL_USER = 'usuario'

export const getNotifications = async (userId,pageNum,limit) => {
    try{
        const response = await axios.get(`${API_BASE_URL}/${URL_USER}/${userId}/notificaciones`, 
                                          {params: {pageNum: pageNum, limit:limit}}
        )
        
        return {
            notificaciones: response.data.notificaciones,
            currentPage: response.data.paginacion.page,
            totalPages: response.data.paginacion.total
        }   
    }
    catch(err){
        console.error("Error en getRead:", err)
        return {
            notificaciones: [],
            currentPage: 1,
            totalPages: 1
        };
        }
}

export const getRead = async (userId,pageNum,limit) => {
    try{
        const response = await axios.get(`${API_BASE_URL}/${URL_USER}/${userId}/leidas`, 
                                          {params: {pageNum: pageNum, limit:limit}} 
        )
        console.log("ESTO ES LO QUE MANDA EL GETREAD", response)
        return {
            notificaciones: response.data.notificaciones,
            currentPage: response.data.paginacion.page,
            totalPages: response.data.paginacion.total
        }   
        
    } 
    catch(err){
        console.log(err)
    }
} 

export const getUnRead = async (userId,pageNum,limit) => {
    try{
        const response = await axios.get(`${API_BASE_URL}/${URL_USER}/${userId}/no-leidas`, 
                                          {params: {pageNum: pageNum, limit:limit}}
        )
        console.log("ESTO ES LO QUE MANDA EL GETREAD", response)
        return {
            notificaciones: response.data.notificaciones,
            currentPage: response.data.paginacion.page,
            totalPages: response.data.paginacion.total
        }   
        
    }
    catch(err){
        console.log(err)
    }
}

export const hasUnreadNoti = async (userId) => {
    try{
        const response = await axios.get(`${API_BASE_URL}/${URL_USER}/${userId}/unread-count`)
        return{
            hasUnreadNotifications: response.data.hasUnRead
        }
    }
    catch(err){
        console.log(err)
    }
}

export async function markAsRead(notificationId) {
  const res = await fetch(`${API_BASE_URL}/notificaciones/${notificationId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error al marcar como leída");
  }

  return data;
}

