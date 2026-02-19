import React from 'react';

function Universe(){

    return(
       <div className='container mt-5'>
        <div className='row text-center'>
            <h1>The Zerodha Universe</h1>
            <p>Extend your trading and investment experience even further with our partner platforms.</p>

<div className='col-4 p-3 mt-5'>
    <img src='/media/smallcaseLogo.png' style={{width:"100px", height:"auto"}}/>
     <p className='text-small text-muted'>Thematic statement platform</p>
</div>

<div className='col-4 p-3 mt-5'>
    <img src='/media/sensibullLogo.svg'/>
    <p className='text-small text-muted'>Algo and strategy platform</p>
</div>

<div className='col-4 p-3 mt-5'>
    <img src='/media/sensibullLogo.svg'/>
     <p className='text-small text-muted'>Options trading platform</p>
</div>



<div className='col-4 p-3 mt-5'>
    <img src='/media/zerodhaFundhouse.png' style={{width:"100px", height:"auto"}}/>
     <p className='text-small text-muted'>Asset management</p>
</div>

<div className='col-4 p-3 mt-5'>
    <img src='/media/goldenpiLogo.png'/>
    <p className='text-small text-muted'>Bonds trading platfrom</p>
</div>

<div className='col-4 p-3 mt-5'>
    <img src='/media/goldenpiLogo.png'/>
     <p className='text-small text-muted'>insurance</p>
</div>

<div>
    <button className='p-2 btn btn-primary fs-5 mt-2 mb-5'
 style={{width:"20%", margin:"0 auto"}}>Signup Now</button>
</div>

        </div>
       </div>
    );
}

export default Universe;

