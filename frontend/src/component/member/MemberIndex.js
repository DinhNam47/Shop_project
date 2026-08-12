import Login from "./Login";
import Register from "./Register";

function MemberIndex(){
    return(
        <>
            <section id="form">{/*form*/}
                <div className="container">
                <div className="row">
                    <div className="col-sm-4 col-sm-offset-1">
                    <div className="login-form">{/*login form*/}
                        <h2>Login to your account</h2>
                        
                        <Login/>
                    </div>{/*/login form*/}
                    </div>
                    <div className="col-sm-1">
                        <h2 className="or">OR</h2>
                    </div>
                    <div className="col-sm-4">
                    <div className="signup-form">{/*sign up form*/}
                        <h2>New User Signup!</h2>

                        <Register/>
                    </div>{/*/sign up form*/}
                    </div>
                </div>
                </div>
            </section>{/*/form*/}
        </>
    )
}
export default MemberIndex;