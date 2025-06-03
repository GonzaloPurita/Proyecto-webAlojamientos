import { DatePicker } from 'antd';
import { InputNumber } from 'antd';
import { Input } from 'antd';

function FilteredSearch() {
  return (
    <>
        <form action="">
            {/* Location */}
            <Input/>
            {/* Date */}
            <DatePicker.RangePicker />
            {/* Guests */}
            <InputNumber />
            <button type="submit">Buscar</button>
        </form>
    </>
  )
}
export default FilteredSearch