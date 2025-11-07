import './Main.css';
import { Button, Checkbox, Form, Input, Upload } from 'antd';
import FormItemInput from "../../components/FormItemInput";
import FormItemUpload from "../../components/FormItemUpload";
import axiosInstance from "../../api/axiosInstance";
import {useState} from "react";


const Main = () =>{

    const [title, setTitle] = useState('');
    const [urlSlug, setUrlSlug] = useState('');
    const [image, setImage] = useState(null);

    const handleOnClickSend = async () =>{
        try{
            const params = {
                title : title,
                priority : 0,
                urlSlug : urlSlug,
                image : image[0].thumbUrl,
            };

            const response = await axiosInstance.post("/Categories/add", params);
            console.log(response.data);
            alert("Category was successfully added");
        }
        catch(error){
            console.log(error);
            alert(error);
        }
    }

    return(
        <>
            <div className = {"d-flex flex-column align-items-center"}>
                <Form className = {"w-25"} onFinish={handleOnClickSend}>
                    <FormItemUpload onChange = {(fileList) => setImage(fileList)} buttonText={"Upload photo"} maxCount = {1}/>
                    <FormItemInput onChange = {(e) => setTitle(e.target.value)} label = {"title"} placeholder={"Title"} isRequired={true} message={"Please, enter title"}/>
                    <FormItemInput onChange = {(e) => setUrlSlug(e.target.value)} label = {"urlSlug"} placeholder={"UrlSlug"} isRequired={true} message={"Please, enter urlslug"}/>

                    <Form.Item label={null}>
                        <Button type="primary" htmlType="submit" className = {"w-100"}>
                            Submit
                        </Button>
                    </Form.Item>
                </Form>

            </div>
        </>
    );
}

export default Main;