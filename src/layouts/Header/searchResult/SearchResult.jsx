import { useLockBodyScroll } from '@uidotdev/usehooks';
import Call from "../../../assets/images/png/call.png";
import Edit from "../../../assets/images/png/edit.png";
import Patient from "../../../assets/images/png/patient_image.png";
import { useNavigate } from 'react-router-dom';
import Cookies from "js-cookie"
import API from '../../../services/httpInstance';
import './searchResult.scss';

const SearchResult = ({ filteredResults, setTextQuery, textQuery,setSearchPopper, setPatientId, searchLoading }) => {
    useLockBodyScroll();

    const handleClick = (item)=>{
        setTextQuery(item?.full_name);
        setPatientId(item?.id);
        setSearchPopper(false)
    }

    return (
        <div className="searchResults">
            <div className={filteredResults?.length > 5 ? `list_serach` : ''}>
                {searchLoading ? (
                    <>
                        <p className='d-flex align-items-center justify-content-center'>
                            Searching...
                        </p>
                    </>
                ) : (
                    <>
                        {!searchLoading && filteredResults?.length > 0 && filteredResults?.map((item) => {
                            return (<>
                                <div style={{ cursor: 'pointer' }} className="singleResult" onClick={()=> {handleClick(item)}}>
                                    <div className='tw-flex tw-gap-5'>
                                        <img className='patient' src={item?.photo} alt="Patient" />
                                        <div>
                                            <h5>{item?.full_name}</h5>
                                            <p>{item?.mr_number}</p>
                                        </div>
                                    </div>
                                    <div><h5>{item?.age} Yrs | {item?.gender} </h5></div>
                                    <div className='tw-flex tw-gap-7'><h5><img src={Call} alt="" /> {item?.primary_phone} </h5> <img src={Edit} alt="" className='edit' /></div>
                                </div>
                            </>)
                        })}
                        {(textQuery?.trim() !== null && textQuery?.trim() !== "" && !filteredResults?.length)
                            &&
                            <div className='noRes'>  No results found </div>
                        }
                    </>
                )}

            </div>
        </div>
    )
}

export default SearchResult;
