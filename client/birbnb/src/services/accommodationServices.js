import axios from 'ax'

export const getAllAccommodations = async () => {
    try {
        const response = await axios.get('url');
        return response.data
    }
    catch(error) {
        console.log(error)
    }
}





