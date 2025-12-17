function Message() {
    return (
        <div className="message my-10">
            <div className="container">
                <div className="row">
                    <div className="col-md-6 mb-4">
                        <input className="w-[100%] px-3" type="text" placeholder="your name" name="name" />
                    </div>
                    <div className="col-md-6 mb-4">
                        <input className="w-[100%] px-3" type="text" placeholder="your email" name="email" />
                    </div>
                    <div className="col-md-12 mb-4 ">
                        <textarea className="w-[100%] px-3 pt-3" name="your message" id="">your message</textarea>
                    </div>

                    <div className="col-md-12 text-center ">
                        <button className="main-button">send message</button>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Message;