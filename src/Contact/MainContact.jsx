function MainContact(){
    return(
        <main className="main-contact">
            <div className="container">
                <div className="row">
                    {/*phone*/}
                    <div className="col-md-3 text-center mb-3">
                        <i className="fa-solid fa-phone icoon"></i>
                        <h4 className="mt-3 mb-2">phone</h4>
                        <p>+01-3-8888-6868</p>
                    </div>
                    {/*address*/}
                    <div className="col-md-3 text-center mb-3">
                        <i className="fa-solid fa-location-dot icoon"></i>
                        <h4 className="mt-3 mb-2">Address</h4>
                        <p>60-49 Road 11378 New York</p>
                    </div>
                    {/*time*/}
                    <div className="col-md-3 text-center mb-3">
                        <i className="fa-solid fa-clock icoon"></i>
                        <h4 className="mt-3 mb-2">Open time</h4>
                        <p>10:00 am to 23:00 pm</p>
                    </div>
                    {/*email*/}
                    <div className="col-md-3 text-center mb-3">
                        <i className="fa fa-envelope icoon"></i>
                        <h4 className="mt-3 mb-2">Email</h4>
                        <p>hello@colorlib.com</p>
                    </div>
                </div>
            </div>
            


        </main>
    )
}
export default MainContact;