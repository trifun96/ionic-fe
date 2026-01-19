import { useState } from 'react';
import { IonContent, IonCard, IonCardContent, IonHeader, IonToolbar, IonTitle, IonList, IonItem, IonLabel, IonInput, IonButton } from '@ionic/react';
import './AuthForm.css';
import { AuthFormData } from '../../types/AuthFormData';

interface AuthFormProps {
  type: 'signup' | 'login';
  onSubmit: (data: AuthFormData) => void;
  onClose: () => void;
}

const AuthForm = ({ type, onSubmit, onClose }: AuthFormProps) => {
  const [formData, setFormData] = useState<AuthFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleChange = (field: keyof AuthFormData, value: string) => {
    console.log(value, 'val');
    console.log(field,'field');
    
    
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.email || !formData.password) {
      alert("Email and password are required!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <IonContent className="auth-form-content">
      <IonCard className="auth-card">
        <div className="close-wrapper">
          <button className="close-btn" onClick={onClose}>X</button>
        </div>
        <IonCardContent>
          <IonHeader>
            <IonToolbar>
              <IonTitle>{type === 'signup' ? 'Sign Up' : 'Log In'}</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonList>
            {type === 'signup' && (
              <>
                <IonItem>
                  <IonLabel position="floating">First Name</IonLabel>
                  <IonInput value={formData.firstName} onIonChange={e => handleChange('firstName', e.detail.value || '')} />
                </IonItem>
                <IonItem>
                  <IonLabel position="floating">Last Name</IonLabel>
                  <IonInput value={formData.lastName} onIonChange={e => handleChange('lastName', e.detail.value || '')} />
                </IonItem>
              </>
            )}
            <IonItem>
              <IonLabel position="floating">Email</IonLabel>
              <IonInput value={formData.email} type="email" onIonChange={e => handleChange('email', e.detail.value || '')} required />
            </IonItem>
            <IonItem>
              <IonLabel position="floating">Password</IonLabel>
              <IonInput value={formData.password} type="password" onIonChange={e => handleChange('password', e.detail.value || '')} required />
            </IonItem>
          </IonList>
          <IonButton expand="block" onClick={handleSubmit}>
            {type === 'signup' ? 'Sign Up' : 'Log In'}
          </IonButton>
        </IonCardContent>
      </IonCard>
    </IonContent>
  );
};

export default AuthForm;
