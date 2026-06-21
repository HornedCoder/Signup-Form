export default function Form() {

    function signUp(formData) {
        const data = Object.fromEntries(formData)
        const dietRest = formData.getAll("dietryRestrictions")
        const allData = {
            ...data,
            dietRest
        }
        console.log(allData)
    }

    return (
        <section>
            <h1>SignUp Form</h1>
            <form action={signUp}>
                <label htmlFor="email">Email</label>
                <input type="text" name="email" id="email" defaultValue="joe@smalls.com"></input>
                <br />
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" defaultValue="cankcldkanc"></input>
                <br />
                <label htmlFor="description">Description</label>
                <textarea name="description" id="description" defaultValue="This is a description."></textarea>
                <br />
                <fieldset>
                    <legend>Employment Status</legend>
                    <label>
                        <input type="radio" name="employmentStatus" defaultChecked={true} value="unemployed"></input>
                        Unemployed
                    </label>
                    <label>
                        <input type="radio" name="employmentStatus" value="part-time"></input>
                        Part-time
                    </label>
                    <label>
                        <input type="radio" name="employmentStatus" value="full-time"></input>
                        Full-time
                    </label>
                </fieldset>
                <br />
                <fieldset>
                    <legend>Dietry Restrictions</legend>
                    <label>
                        <input type="checkbox" name="dietryRestrictions" defaultChecked={true} value="meat"></input>
                        Meat
                    </label>
                    <label>
                        <input type="checkbox" name="dietryRestrictions" value="milk"></input>
                        Milk
                    </label>
                    <label>
                        <input type="checkbox" name="dietryRestrictions" value="bread"></input>
                        Bread
                    </label>
                </fieldset>
                <br />
                <label htmlFor="favColor">What is your favorite color?</label>
                <select id="favColor" name="favColor" defaultValue="" required>
                    <option value="" disabled>-- Choose a color --</option>
                    <option value="red">Red</option>
                    <option value="orange">Orange</option>
                    <option value="yellow">Yellow</option>
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                    <option value="indigo">Indigo</option>
                    <option value="violet">Violet</option>
                </select>
                <br />
                <button>Submit</button>
            </form>
        </section>
    )
}