import {Form, Input } from 'antd';

const FormItemInput = ({label, isRequired, message, placeholder, onChange}) =>{
    return(
        <Form.Item
            label = {label}
            name = {label}
            rules={[{required: isRequired, message: message}]}
        >
            <Input placeholder={placeholder} onChange = {onChange}/>
        </Form.Item>
    );
}

export default FormItemInput;