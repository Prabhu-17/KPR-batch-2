const User = ({name,age,skills}) => {
  return (
    <div>
        <h3>I am {name} and {age} years old</h3>
        <ol>
            {skills.map((skill)=>(
                <li>{skill}</li>
            ))}
        </ol>
    </div>
  )
}
export default User