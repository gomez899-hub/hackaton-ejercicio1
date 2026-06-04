import { useState, useEffect } from 'react'
import { supabase } from './supabase'

function App() {
  const [tareas, setTareas] = useState([])
  const [nuevaTarea, setNuevaTarea] = useState('')

  useEffect(() => {
    cargarTareas()

    const subscription = supabase
      .channel('tasks')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, () => {
        cargarTareas()
      })
      .subscribe()

    return () => supabase.removeChannel(subscription)
  }, [])

  async function cargarTareas() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: true })
    if (!error) setTareas(data)
  }

  async function agregarTarea() {
    const texto = nuevaTarea.trim()
    if (!texto) return
    const { data, error } = await supabase
      .from('tasks')
      .insert({ texto, completada: false })
      .select()
      .single()
    if (!error) {
      setTareas([...tareas, data])
      setNuevaTarea('')
    }
  }

  async function toggleTarea(id, completada) {
    const { data, error } = await supabase
      .from('tasks')
      .update({ completada: !completada })
      .eq('id', id)
      .select()
      .single()
    if (!error) {
      setTareas(tareas.map(t => (t.id === id ? data : t)))
    }
  }

  async function eliminarTarea(id) {
    const { error } = await supabase.from('tasks').delete().eq('id', id)
    if (!error) setTareas(tareas.filter(t => t.id !== id))
  }

  return (
    <div style={{ maxWidth: 480, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Lista de Tareas</h1>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input
          type="text"
          value={nuevaTarea}
          onChange={e => setNuevaTarea(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && agregarTarea()}
          placeholder="Nueva tarea..."
          style={{ flex: 1, padding: '0.4rem 0.6rem', fontSize: '1rem' }}
        />
        <button onClick={agregarTarea} style={{ padding: '0.4rem 1rem', fontSize: '1rem' }}>
          Agregar
        </button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tareas.map(tarea => (
          <li
            key={tarea.id}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}
          >
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => toggleTarea(tarea.id, tarea.completada)}
            />
            <span style={{ flex: 1, textDecoration: tarea.completada ? 'line-through' : 'none' }}>
              {tarea.texto}
            </span>
            <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App