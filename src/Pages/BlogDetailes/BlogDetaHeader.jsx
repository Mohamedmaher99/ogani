function BlogDetaHeader() {
    return (
        <header className="blog-det flex justify-center mb-16 items-center">
            <div className="container">
                <div className="row">
                    {/*name page*/}
                    <div className="col-md-12 tilte flex justify-center items-center ">
                        <h2 className="text-center">The Moment You Need To Remove Garlic From The Menu</h2>
                    </div>
                    {/*home and name pang*/}
                    <div className="col-md-12 sub-title hom-pag flex justify-center items-center">
                        <div>
                            <span className="spn1">By Michael Scofield</span>
                        </div>
                        <div>
                            <span className="spn2">January 14, 2019</span>
                            <span>
                                8 Comments
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </header>
    )
}
export default BlogDetaHeader;