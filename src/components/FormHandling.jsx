import { useState } from "react";
const initialData = {
    name: "",
    age: "",
    email: "",
    password: "",
    confirmPassword: "",
    skills: [],
    gender: "",
    state: ""

}
const initialErrors = {
    name: "",
    age: "",
    email: "",
    password: "",
    confirmPassword: "",
    skills: "",
    gender: "",
    state: ""

}


export default function FormHandling() {
    // states 
    const [formData, setFormData] = useState(initialData)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [submittedData, setSubmittedData] = useState(null);
    const [formErrors, setFormErrors] = useState(initialErrors);
    // used values 
    const stateOptions = ["Andhra Pradesh", "Bihar", "Chattisgarh", "Delhi", "Goa", "Haryana", "Jharkhand", "Karnataka", "Maharashtra", "Punjab", "Rajashtan", "Telangana", "Uttar Pradesh"];
    const skillOptions = ["HTML", "CSS", "JavaScript", "React"];
    const requiredFields = ["name", "age", "password", "confirmPassword", "skills", "gender", "state"]

    //  invoked when user interacts with inputs 
    function changeHandler(eventObj) {
        let { name, value, type, checked } = eventObj.target
        // for checkboxes only 
        if (type === "checkbox") {
            if (name === "skills") {
                if (checked) {

                    validateData(eventObj.target)
                    setFormData(prev => ({ ...prev, skills: [...prev.skills, value] }))
                } else {
                    validateData(eventObj.target)
                    setFormData(prev => ({ ...prev, skills: prev.skills.filter(skill => skill !== value) }))
                }
            }
        }

        // for everything else like Text,password,email,radio,select 
        else {
            validateData(eventObj.target)
            setFormData(prev => ({ ...prev, [name]: value }))
        }

    }
    // validating form fields 
    function validateData({ name, value, type, checked }) {
        //validating name
        if (name === "name") {
            if (!value.trim()) {
                setFormErrors(prev => ({ ...prev, [name]: "Name is required" }))
            }

            else if (value.trim().length < 2) {
                setFormErrors(prev => ({ ...prev, [name]: "Name must be at least 2 characters long" }))
            }

            else if (!/^[A-Za-z\s]+$/.test(value.trim())) {
                setFormErrors(prev => ({ ...prev, [name]: "Name should contain only letters and spaces" }))
            }
            else {
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }
        }
        //validating age
        else if (name === "age") {
            const trimmed = value.trim();
            const num = Number(trimmed)

            if (!trimmed) {
                setFormErrors(prev => ({ ...prev, [name]: "Age is required" }))
            }
            else if (Number.isNaN(num)) {
                setFormErrors(prev => ({ ...prev, [name]: "Age must be a valid number" }))
            }
            else if (!Number.isInteger(num)) {
                setFormErrors(prev => ({ ...prev, [name]: "Age must be a whole number" }))
            }
            else if (num < 1 || num > 120) {
                setFormErrors(prev => ({ ...prev, [name]: "Age must be between 1 and 120" }))
            }
            else {
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }
        }
        //validating email
        else if (name === "email") {
            const trimmed = value.trim();
            if (!trimmed) {
                setFormErrors(prev => ({ ...prev, [name]: "Email is required" }))
            }
            // checking structure
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                setFormErrors(prev => ({ ...prev, [name]: "Enter a valid email address" }))
            }
            else {
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }
        }
        //validating password
        else if (name === "password") {
            const trimmed = value.trim();
            //checking it is not empty
            if (!trimmed) {
                setFormErrors(prev => ({ ...prev, [name]: "Password is required" }))
            }
            //ensuring it has at least 8 characters
            else if (trimmed.length < 8) {
                setFormErrors(prev => ({ ...prev, [name]: "Password must be at least 8 characters long" }))
            }
            // ensuring it has atleast 1 upper case letter
            else if (!/[A-Z]/.test(trimmed)) {
                setFormErrors(prev => ({ ...prev, [name]: "Password must contain at least one uppercase letter" }))
            }
            // ensuring it has atleast 1 lower case letter
            else if (!/[a-z]/.test(trimmed)) {
                setFormErrors(prev => ({ ...prev, [name]: "Password must contain at least one lowercase letter" }))
            }
            // ensuring it has atleast 1 no.
            else if (!/[0-9]/.test(trimmed)) {
                setFormErrors(prev => ({ ...prev, [name]: "Password must contain at least one number" }))
            }
            // ensuring it has atleast 1 special character
            else if (!/[!@#$%^&*(),.?\":{}|<>]/.test(trimmed)) {
                setFormErrors(prev => ({ ...prev, [name]: "Password must contain at least one special character" }))
                return;
            }
            else {
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }

            //re-validating confirm password if user has already typed it and this will not execute if it is blank
            const confirmTrimmed = formData.confirmPassword.trim()
            if (confirmTrimmed) {
                //if confirm password exists but does not matches with current password
                if (confirmTrimmed !== trimmed) {
                    setFormErrors(prev => ({ ...prev, confirmPassword: "Passwords do not match" }))
                }
                //if confirm password exits and it matches with current password
                else {
                    setFormErrors(prev => ({ ...prev, confirmPassword: "" }))
                }
            }

        }
        //validating confirm password
        else if (name === "confirmPassword") {
            const trimmed = value.trim()
            //confirm password is not empty
            if (!trimmed) {
                setFormErrors(prev => ({ ...prev, [name]: "Confirm Password is required" }))
            }
            // password and confirm password matches
            else if (trimmed !== formData.password) {
                setFormErrors(prev => ({ ...prev, [name]: "Passwords do not match" }))
            }
            else {
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }
        }
        //validating that atleast one skill is selected
        else if (name === "skills") {
            //in changeHandler we call validateData before setFormData ie before updating form data so latest action is not stored in form datat so we need to mimic what the updated skills array will look like
            const updatedSkills = checked ? [...formData.skills, value] : formData.skills.filter(skill => skill !== value)
            //checking if it has no skills
            if (updatedSkills.length === 0) {
                setFormErrors(prev => ({ ...prev, [name]: "Select at least one skill" }))
            }
            else {
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }
        }
        //validating gender 
        else if (name === "gender") {
            if (!value) { //bcuz gender:male/female/other 
                setFormErrors(prev => ({ ...prev, [name]: "Please select a gender" }))
            }
            else {
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }
        }
        //validating state is selected or not 
        else if(name==="state"){
            const trimmed=value.trim()
            if(!trimmed){
                setFormErrors(prev => ({ ...prev, [name]: "Please select a state" }))
            }
            else{
                setFormErrors(prev => ({ ...prev, [name]: "" }))
            }
        }
    }
    //submit handler
    function submitHandler(eventObj) {
        eventObj.preventDefault();
        //as i dont have any api to send data to so i am mimicing some action on submit like for updating 
        setIsSubmitted(true)
        //not clearing form on submit as otherwise printed data will also disappear so will add clear button as 2nd button
        setSubmittedData({ ...formData })
    }
    //form clearing
    function clearForm() {
        setFormData(initialData)
        setIsSubmitted(false)
        setSubmittedData(null)
        setFormErrors(initialErrors)
    }
    // submit button disabling in case of error or not filled logic
    const hasErrors = Object.values(formErrors).some(msg => (msg && msg.trim() !== ""))
    const hasEmptyRequired = requiredFields.some(field => {
        if (field === "skills") {
            return formData.skills.length === 0
        }
        return !(formData[field].trim())
    })
    const isInValid = hasErrors || hasEmptyRequired


    return (
        <>
            <form onSubmit={submitHandler}>
                <label >
                    Name : <input name="name" onChange={changeHandler} value={formData.name} type="text" />
                    <div><span style={{ color: "red" }}>{formErrors.name || "\u00A0"}</span></div>
                </label>
                <label >
                    Age : <input name="age" onChange={changeHandler} value={formData.age} type="text" />
                    <div><span style={{ color: "red" }}>{formErrors.age || "\u00A0"}</span></div>
                </label>
                <label >
                    Email : <input name="email" onChange={changeHandler} value={formData.email} type="email" />
                    <div><span style={{ color: "red" }}>{formErrors.email || "\u00A0"}</span></div>
                </label>
                <label >
                    Password : <input name="password" onChange={changeHandler} value={formData.password} type="password" />
                    <div><span style={{ color: "red" }}>{formErrors.password || "\u00A0"}</span></div>
                </label>
                <label >
                    Confirm Password : <input name="confirmPassword" onChange={changeHandler} value={formData.confirmPassword} type="password" />
                    <div><span style={{ color: "red" }}>{formErrors.confirmPassword || "\u00A0"}</span></div>
                </label>
                <div>Select Skillset :
                    {
                        skillOptions.map(skill => (
                            <label key={skill}>
                                <input name="skills" type="checkbox" onChange={changeHandler} value={skill} checked={formData.skills.includes(skill)} /> {skill}
                            </label>
                        ))
                    }
                    <div><span style={{ color: "red" }}>{formErrors.skills || "\u00A0"}</span></div>

                </div>
                <div>
                    Gender :
                    <label>
                        <input type="radio" name="gender" value={"male"} checked={formData.gender === "male"} onChange={changeHandler} /> Male
                    </label>
                    <label>

                        <input type="radio" name="gender" value={"female"} checked={formData.gender === "female"} onChange={changeHandler} /> Female
                    </label>
                    <label>
                        <input type="radio" name="gender" value={"other"} checked={formData.gender === "other"} onChange={changeHandler} /> Other
                    </label>
                    <div><span style={{ color: "red" }}>{formErrors.gender || "\u00A0"}</span></div>
                </div>
                <div>
                    State :
                    <select name="state" value={formData.state} onChange={changeHandler}>
                        <option value="">Choose State</option>
                        {
                            stateOptions.map(state => (
                                <option key={state} value={state} >{state}</option>
                            ))
                        }
                    </select>
                    <div><span style={{ color: "red" }}>{formErrors.state || "\u00A0"}</span></div>
                </div>
                <button type="submit" disabled={isInValid}>Submit</button>
                <button type="reset" onClick={clearForm}>Clear</button>
            </form>
            <div>
                <hr />
                <h2>Live Form Data</h2>
                {Object.entries(formData).map(([objKey, value]) => (<div key={objKey}>{objKey} : {value}</div>))}
            </div>
            <hr />
            {isSubmitted && submittedData && <div>
                <h2>Data submtted</h2>
                {Object.entries(submittedData).map(([objKey, value]) => (<div key={objKey}>{objKey} : {value}</div>))}
            </div>}

        </>
    )
}