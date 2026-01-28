
const WelcomeCard = ({ icon, title, subtitle }) => {
    return (
        <div>
            <h1>{title}</h1>
            <h2>{subtitle}</h2>
            <h3>{icon}</h3>
        </div>
    )
}
export default WelcomeCard;