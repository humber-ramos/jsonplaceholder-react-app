import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

// Recibe:
// - initialValues: objeto con { title, body, userId } cuando editamos, o null cuando creamos
// - onSubmitPost: función asíncrona que envía los datos validados a la vista padre
// - onCancel: función opcional para cancelar la edición y volver a modo "crear"
// - isSubmitting: booleano para bloquear el botón mientras se guarda
function PostForm({ initialValues, onSubmitPost, onCancel, isSubmitting = false }) {
  // Inicializamos react-hook-form con valores por defecto
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      body: '',
      userId: '1',
    },
  });

  // Cada vez que cambia initialValues (por ejemplo, al hacer clic en "Editar" en un post
  // o al cancelar la edición), sincronizamos los campos del formulario con reset()
  useEffect(() => {
    if (initialValues) {
      reset({
        title: initialValues.title || '',
        body: initialValues.body || '',
        userId: String(initialValues.userId || 1),
      });
    } else {
      reset({
        title: '',
        body: '',
        userId: '1',
      });
    }
  }, [initialValues, reset]);

  // Esta función solo se ejecuta si todas las reglas de validación pasan
  const handleValidSubmit = async (formData) => {
    // Limpiamos espacios sobrantes en los extremos antes de enviar
    const cleanedData = {
      title: formData.title.trim(),
      body: formData.body.trim(),
      userId: Number(formData.userId) || 1,
    };

    const wasSaved = await onSubmitPost(cleanedData);

    // Si estamos creando (no editando) y se guardó correctamente, limpiamos el formulario
    if (!initialValues && wasSaved) {
      reset({
        title: '',
        body: '',
        userId: formData.userId || '1',
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleValidSubmit)}
      noValidate
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        padding: '20px',
        backgroundColor: '#f8fafc',
        marginBottom: '24px',
      }}
    >
      {/* Cambia el encabezado según estemos creando o editando */}
      <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.2rem', color: '#0f172a' }}>
        {initialValues ? `Editar publicación #${initialValues.id}` : 'Crear nueva publicación'}
      </h2>

      {/* Campo: ID de usuario */}
      <div style={{ marginBottom: '14px' }}>
        <label
          htmlFor="post-userId"
          style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#1e293b' }}
        >
          ID de usuario
        </label>
        <input
          id="post-userId"
          type="number"
          min="1"
          {...register('userId', {
            // Regla obligatoria: no puede quedar vacío
            required: 'El ID de usuario es obligatorio.',
            // Validación personalizada para evitar espacios o valores inválidos
            validate: (value) =>
              String(value).trim() !== '' && Number(value) >= 1
                ? true
                : 'Ingresa un ID de usuario válido (mayor o igual a 1).',
          })}
          style={{
            width: '100%',
            maxWidth: '180px',
            padding: '8px 12px',
            borderRadius: '6px',
            border: errors.userId ? '1px solid #dc2626' : '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
          }}
        />
        {/* Mensaje de error si el campo userId no pasa la validación */}
        {errors.userId && (
          <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: '6px 0 0' }}>
            {errors.userId.message}
          </p>
        )}
      </div>

      {/* Campo: Título de la publicación */}
      <div style={{ marginBottom: '14px' }}>
        <label
          htmlFor="post-title"
          style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#1e293b' }}
        >
          Título
        </label>
        <input
          id="post-title"
          type="text"
          placeholder="Escribe el título de la publicación"
          {...register('title', {
            // Regla obligatoria: campo no vacío
            required: 'El título es obligatorio y no puede estar vacío.',
            // Validación adicional: si el usuario escribe solo espacios ("   "), se rechaza
            validate: (value) =>
              value.trim().length > 0 || 'El título no puede contener solo espacios en blanco.',
          })}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '10px 12px',
            borderRadius: '6px',
            border: errors.title ? '1px solid #dc2626' : '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
          }}
        />
        {/* Mensaje de error si title está vacío */}
        {errors.title && (
          <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: '6px 0 0' }}>
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Campo: Contenido / cuerpo de la publicación */}
      <div style={{ marginBottom: '18px' }}>
        <label
          htmlFor="post-body"
          style={{ display: 'block', marginBottom: '6px', fontWeight: '600', color: '#1e293b' }}
        >
          Contenido
        </label>
        <textarea
          id="post-body"
          rows="4"
          placeholder="Escribe el contenido de la publicación"
          {...register('body', {
            // Regla obligatoria: campo no vacío
            required: 'El contenido es obligatorio y no puede estar vacío.',
            // Evita textos formados únicamente por espacios en blanco
            validate: (value) =>
              value.trim().length > 0 || 'El contenido no puede contener solo espacios en blanco.',
          })}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '10px 12px',
            borderRadius: '6px',
            border: errors.body ? '1px solid #dc2626' : '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            resize: 'vertical',
          }}
        />
        {/* Mensaje de error si body está vacío */}
        {errors.body && (
          <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: '6px 0 0' }}>
            {errors.body.message}
          </p>
        )}
      </div>

      {/* Botones de acción */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            backgroundColor: '#2563eb',
            color: '#ffffff',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          {isSubmitting
            ? 'Guardando...'
            : initialValues
              ? 'Guardar cambios'
              : 'Crear publicación'}
        </button>

        {/* Solo mostramos "Cancelar edición" cuando estamos editando un post existente */}
        {initialValues && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            style={{
              backgroundColor: '#e2e8f0',
              color: '#0f172a',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default PostForm;