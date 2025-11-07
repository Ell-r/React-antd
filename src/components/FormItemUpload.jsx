import {Form, message, Upload} from "antd";
import { PlusOutlined } from '@ant-design/icons';

const FormItemUpload = ({buttonText, maxCount, onChange}) =>{

    const beforeUpload = (file) =>{
        const isImage = file.type === 'image/jpeg' || file.type === 'image/png';
        if(!isImage){
            message.error("You can upload only the image format.");
            return Upload.LIST_IGNORE;
        }
    }

    return(
        <>
            <Form.Item name = "image" valuePropName="fileList" rules={[{required: true, message: "Please, choose a picture"}]} getValueFromEvent={(e) => e && e.fileList}>
                <Upload onChange={({ fileList }) => onChange(fileList)} action={null} listType="picture-card" maxCount={maxCount} beforeUpload={beforeUpload}>
                    <button
                        style={{ color: 'inherit', cursor: 'inherit', border: 0, background: 'none' }}
                        type="button"
                    >
                        <PlusOutlined />
                        <div>{buttonText}</div>
                    </button>
                </Upload>
            </Form.Item>
        </>
    );
}

export default FormItemUpload;