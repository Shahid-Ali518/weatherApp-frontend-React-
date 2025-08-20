import React, { use, useEffect, useState } from 'react'
import "./Profile.css";
import ApiService from '../service/ApiService';

const ProfilePage = () => {

   const [userName, setUserName] = useState("");
   const [userEmail, setUserEmail] = useState("");
   const [userPicture, setUserPicture] = useState("");
   const [error, setError] = useState('');

   useEffect(() =>{

        const fetchUserInfo =  async () =>{
            try{

                const userInfo = await ApiService.getUserinfo();
                setUserName(userInfo.name);
                setUserEmail(userInfo.email);
                setUserPicture(userInfo.picture);
            
            }
            catch(error){
                setError(error?.response?.data?.message || error.message)
                setTimeout(() => {
                    setError('');
                }, 5000);
            }
        }
        
        fetchUserInfo();
        console.log(userPicture)
   }, [])
   
  return (
    <div>
      
      {error && <p>{error}</p>}

      <div className="profile-container">
        <div className="profile-image">
            <img src={userPicture} alt="profile-picture" />
        </div>
        <div className="profile-details">
            <h3><strong>Name: </strong>{userName}</h3>
            <h3><strong>Email: </strong>{userEmail}</h3>
        </div>
      </div>
    </div>
  )
};

export default ProfilePage;
