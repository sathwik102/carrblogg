import { campaign } from "@/app/routapages/campaign/page";
import axios from "axios";


const apiurl = "http://localhost:3001/campaign";

export const AddCampaign = async(req:campaign) =>{
    const res = await axios.post(apiurl,req);
    return res.data;
}

export const getCampaign = async() =>{
    const res = await axios.get(apiurl);
    return res.data;
}
export const UpdateCampaign = async (id: number, campaign: campaign) => {
    const res = await axios.put(`${apiurl}/${id}`,campaign);
    return res.data;
}

export const deleteCampaign = async (id:number) => {
    const res = await axios.delete(`${apiurl}/${id}`);
    return res.data;
}


