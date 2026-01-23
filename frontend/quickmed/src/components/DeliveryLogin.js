
// frontend code

// import React from 'react';
// import BaseLogin from './BaseLogin';

// const DeliveryLogin = ({ onLoginSuccess }) => {
//   const userDetails = {
//     type: 'delivery',
//     label: 'Delivery Partner',
//     title: 'Medical Delivery Portal',
//     quote: 'Join our network of healthcare heroes delivering medicines and supplies to those in need',
//     emailLabel: 'Partner Email',
//     emailPlaceholder: 'Enter your partner email',
//     features: [
//       'View delivery assignments',
//       'Track delivery routes',
//       'Update delivery status',
//       'Earn delivery commissions',
//       'Access customer feedback'
//     ]
//   };

//   return (
//     <BaseLogin 
//       userType="delivery"
//       userDetails={userDetails}
//       onLoginSuccess={onLoginSuccess}
//     />
//   );
// };

// export default DeliveryLogin;










// login integration  work done

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import BaseLogin from './BaseLogin';

const DeliveryLogin = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const userDetails = {
    label: 'Delivery Partner',
  };

  // 🔥 REAL BACKEND LOGIN
  const handleLoginSuccess = async ({ email, password }) => {
    try {
      setIsLoading(true);

      const response = await axios.post(
        'http://127.0.0.1:8000/delivery/api/login/',
        { email, password }
      );

      const data = response.data.user || response.data;

      const user = {
        id: data.id,
        email: data.email,
        phone: data.phone,
        fullName: data.full_name,
        userType: 'delivery',
      };

      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('deliveryToken', response.data.token);

      navigate('/delivery/dashboard');

    } catch (err) {
      alert('❌ Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BaseLogin
      userType="delivery"
      userDetails={userDetails}
      onLoginSuccess={handleLoginSuccess}
      isLoading={isLoading}
    />
  );
};

export default DeliveryLogin;













// 



