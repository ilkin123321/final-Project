import React from 'react'
import Inbox from '../../../companents/Inbox/Inbox'
import { SlCreditCard } from "react-icons/sl";
import { GoShieldCheck } from "react-icons/go";
import { FiTruck } from "react-icons/fi";
import { FaMedal } from "react-icons/fa6";
import "./paymentmethods.css";
const PaymentMethods = () => {
  return (
    <>
    <div className="Pmethodscontainer">

       <a href=""><Inbox icon={<SlCreditCard />} title={'Qapıda rəsmiləşdirmə'} text={'Nağd, hissə-hissə və ya kartla ödəmə imkanı'}

        /></a> 
        <a href="">  <Inbox icon={<GoShieldCheck />} title={'Zəmanət seçimi'} text={'İstehsalçı zəmanəti, qızıl zəmanət, zəmanət plus'}

        /></a>
        <a href="">  <Inbox icon={<FiTruck />} title={'Pulsuz çatdırılma'} text={'49.99AZN-dən yuxarı sifarişlərə pulsuz çatdırılma'}

        /></a>
        <a href=""> <Inbox icon={<FaMedal />} title={'Ən yaxşı qiymətə zəmanət!'} text={'Daha ucuz tap, qiymət fərqinin 120%-ni geri al'}

        /></a>
    </div>
      
    </>
  )
}

export default PaymentMethods
