import { useState } from "react";
import convertorColorStyle from "./ConvertorColor.module.css";

export function ConvertorColor() {
    const [form, setForm] = useState({
        color: '',
        divColor: ''
    });

    function handleChange(e) {
        let color = e.target.value;
        setForm({...form, color: color});
        if (color.length !== 7) {
            setForm({...form, color: color, divColor: 'Ошибка'});
        }
        else if (color[0] !== '#') {
            setForm({...form, color: color, divColor: 'Ошибка'});
        }
        else {
            let r = parseInt(color.slice(1, 3), 16);
            let g = parseInt(color.slice(3, 5), 16);
            let b = parseInt(color.slice(5, 7), 16);

            if (isNaN(r) || isNaN(g) || isNaN(b)) {
                setForm({...form, color: color, divColor: 'Ошибка'});
            }
            else {
                setForm({...form, color: color, divColor: `rgb(${r},${g},${b})`});
            }
        }
    }

    return (
        <form className={convertorColorStyle.form_color}  style={{backgroundColor: form.divColor}}>
            <input className={convertorColorStyle.input_color} placeholder="#000000" value={form.color} onChange={handleChange} />
            <div className={convertorColorStyle.div_color}>
                {form.divColor}
            </div>
        </form>
    )
}