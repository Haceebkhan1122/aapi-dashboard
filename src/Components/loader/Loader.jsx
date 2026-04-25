import loader from '../../assets/images/loader_gif.gif';
import './loader.scss';

function Loader() {
    return (
        <>
            <div className="custom-loadingWrapper">
                <img src={loader} className="gif" alt="loader" />
            </div>
        </>
    )
}

export default Loader;