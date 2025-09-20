import React, { useEffect } from 'react'
import { loadCaptchaEnginge, LoadCanvasTemplate } from 'react-simple-captcha';


const CaptchaEngine = () => {
  useEffect(()=>{
    loadCaptchaEnginge(6);
  },[])
  return <LoadCanvasTemplate />
}

export default CaptchaEngine