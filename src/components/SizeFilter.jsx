export default function SizeFilter(props) {
  const currentSize = props.monsterSize;

  const sizesOfMonsters = ['All sizes', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'];
  
  //mapping list of monster sizes
  const list = sizesOfMonsters.map(size => (
    <span 
      className={`wrapper${currentSize === size.toLowerCase() ? ' active' : ''}`}
      key={size}
    >
      <label htmlFor={size}>{size}</label>
      <input 
        id={size} 
        name='size of monster' 
        type='radio' 
        onChange={handleChange}
        checked={currentSize === size.toLowerCase()}
      />
    </span>
  ));
  
  function handleChange(event){
    props.setMonsterSize(event.target.id.toLowerCase())
  };

  return (
    <div className='size-filter'>
      <p>Monster Size:</p>
      <div className='filter-size-buttons'>{list}</div>
    </div>
  )
}