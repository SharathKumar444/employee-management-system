import { useNavigate } from "react-router-dom";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

function Login() {

const navigate = useNavigate();

function handleLogin() {
navigate("/dashboard");
}

return (

<div className="loginPage">

<div className="loginBox">

<div className="loginIcon">
👥
</div>

<h1>Welcome Back!</h1>

<p className="subtitle">
Login to your account
</p>

<label>Email</label>

<Input
type="email"
placeholder="Enter your email"
/>

<label>Password</label>

<Input
type="password"
placeholder="Enter your password"
/>

<div className="loginRow">

<label className="remember">

<input type="checkbox"/>

Remember me

</label>

<span className="forgot">
Forgot password?
</span>

</div>

<Button
text="Login"
onClick={handleLogin}
/>

<p className="footer">

Don't have an account?

<span>
 Contact Admin
</span>

</p>

</div>

</div>

);

}

export default Login;