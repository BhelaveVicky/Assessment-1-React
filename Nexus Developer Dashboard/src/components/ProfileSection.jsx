function ProfileSection({name , role, bio , hire }){
return (
    <div className="profile" >
        <h2>{name}</h2>
        <p>{role}</p>
        <p>{bio}</p>
        <span className="hire" >{hire}</span>
    </div>
)

}
export default ProfileSection;