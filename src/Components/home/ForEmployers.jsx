import Title from "../ui/Title.jsx";
import Button from "../ui/Button.jsx";
import {NavLink} from "react-router-dom";

const ForEmployers = () => {
    return (<div className={'mt-15 px-4 md:px-12.5'}>

            <Title text={'For Employers'}/>
            <p className={'mt-1 text-sm'}>Post jobs, sort applicants and book interview in one place.</p>
            <NavLink to={'/for-employers'} >

                <Button className={'cursor-pointer mt-5 mb-15  '}>Post your first job</Button>
            </NavLink>
        </div>);
};

export default ForEmployers;