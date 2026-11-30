export default function TypeFilter(props) {
  const currentType = props.monsterType;

  const typesOfMonsters = ['All types', 'Aberration', 'Beast', 'Celestial', 'Construct', 'Dragon',
   'Elemental', 'Fey', 'Fiend', 'Giant', 'Humanoid', 'Monstrosity', 'Ooze', 'Plant', 'Undead'];
  
  //mapping list of monster types
  const list = typesOfMonsters.map(type => (
    <span 
      className={`wrapper${currentType === type.toLowerCase() ? ' active' : ''}`}
      key={type}
    >
      <label htmlFor={type}>{type}</label>
      <input 
        id={type} 
        name='type of monster' 
        type='radio' 
        onChange={handleChange}
        checked={currentType === type.toLowerCase()}
      />
    </span>
  ));
  
  function handleChange(event){
    props.setMonsterType(event.target.id.toLowerCase())
  };

  return (
    <div className='type-filter'>
      <p>Monster Type:</p>
      <div className='filter-type-buttons'>{list}</div>
    </div>
  )
}