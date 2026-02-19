import React from 'react';

function Hero(){

    return(
       <section className='container-fluid ' id="supportHero">
        <div className='p-4 ' id="supportWraper" >
            <h3>Support Portal</h3>
            <a href='#' style={{color:"white"}}> Track Tickets</a>
        </div>
        <div className='row p-3 m-5' id="heroSection">
            <div className='col-6 p-3'>
            <h1 className='fs-3'>Search for an answer or browse help topics
            to create a ticket</h1>
<input placeholder='Eg: how do i activate F&O, why is my order getting rejected..' /><br/>
 <a href='#'style={{color:"white"}}>Track account opening</a><br/>
 <a href='#'style={{color:"white"}}>Track segment activation</a><br/>
 <a href='#'style={{color:"white"}}>Intraday margins</a><br/>
 <a href='#'style={{color:"white"}}>Kite user manual</a><br/>
 
            </div>
            <div className='col-6 p-3'>
            <h1 className='fs-3'>Featured</h1>
            <ol>
            <li><a href='#'style={{color:"white"}}>Current Takeovers and Delisting – January, 2024</a><br/></li>
            <li><a href='#'style={{color:"white"}}>Latest Intraday leverages – MIS & CO</a></li>
            </ol>
            </div>

            
        </div>
       </section>
    );
}

export default Hero;

