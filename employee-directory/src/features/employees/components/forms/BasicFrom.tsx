import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import styles from './BasicForm.module.css';

const profileSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.email('Enter a valid email address'),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number'),
  maskedId: z
    .string()
    .trim()
    .regex(/^\d{4}$/, 'Enter only the last 4 digits'),
  addresses: z
    .array(
      z.object({
        city: z.string().trim().min(1, 'City is required'),
        state: z.string().trim().min(1, 'State is required'),
        pinCode: z
          .string()
          .trim()
          .regex(/^\d{6}$/, 'Enter a 6-digit PIN code'),
      }),
    )
    .min(1, 'Add at least one address'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const emptyProfile: ProfileFormData = {
  name: '',
  email: '',
  mobile: '',
  maskedId: '',
  addresses: [{ city: '', state: '', pinCode: '' }],
};



export function ProfileForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: emptyProfile,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'addresses',
  });

  const submittedProfile = useWatch({ control });

  const onSubmit = async (data: ProfileFormData) => {
   

    if (data.mobile.endsWith('0000')) {
      setError('mobile', {
        type: 'server',
        message: 'This mobile number is already registered',
      });
      return;
    }

    console.log('Saved profile:', data);
    reset(emptyProfile);
  };

  return (
    <section className={styles.formSection} aria-labelledby="profile-heading">
      <h2 id="profile-heading">Customer profile</h2>

      {isSubmitSuccessful && (
        <p className={styles.success} role="status">
          Profile saved.
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.field}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          {errors.name && (
            <p id="name-error" className={styles.error} role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          {errors.email && (
            <p id="email-error" className={styles.error} role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="mobile">Mobile number</label>
          <input
            id="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'mobile-error' : undefined}
            {...register('mobile')}
          />
          {errors.mobile && (
            <p id="mobile-error" className={styles.error} role="alert">
              {errors.mobile.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="maskedId">National ID — last 4 digits only</label>
          <input
            id="maskedId"
            type="password"
            inputMode="numeric"
            maxLength={4}
            aria-invalid={Boolean(errors.maskedId)}
            aria-describedby={errors.maskedId ? 'masked-id-error' : 'masked-id-help'}
            {...register('maskedId')}
          />
          <p id="masked-id-help" className={styles.help}>
            Never enter the full ID number.
          </p>
          {errors.maskedId && (
            <p id="masked-id-error" className={styles.error} role="alert">
              {errors.maskedId.message}
            </p>
          )}
        </div>

        <fieldset className={styles.addresses}>
          <legend>Addresses</legend>

          {fields.map((field, index) => {
            const addressErrors = errors.addresses?.[index];

            return (
              <div className={styles.addressRow} key={field.id}>
                <div className={styles.field}>
                  <label htmlFor={`city-${index}`}>City</label>
                  <input
                    id={`city-${index}`}
                    aria-invalid={Boolean(addressErrors?.city)}
                    aria-describedby={addressErrors?.city ? `city-error-${index}` : undefined}
                    {...register(`addresses.${index}.city`)}
                  />
                  {addressErrors?.city && (
                    <p id={`city-error-${index}`} className={styles.error} role="alert">
                      {addressErrors.city.message}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor={`state-${index}`}>State</label>
                  <input
                    id={`state-${index}`}
                    aria-invalid={Boolean(addressErrors?.state)}
                    aria-describedby={addressErrors?.state ? `state-error-${index}` : undefined}
                    {...register(`addresses.${index}.state`)}
                  />
                  {addressErrors?.state && (
                    <p id={`state-error-${index}`} className={styles.error} role="alert">
                      {addressErrors.state.message}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor={`pin-${index}`}>PIN code</label>
                  <input
                    id={`pin-${index}`}
                    inputMode="numeric"
                    maxLength={6}
                    aria-invalid={Boolean(addressErrors?.pinCode)}
                    aria-describedby={addressErrors?.pinCode ? `pin-error-${index}` : undefined}
                    {...register(`addresses.${index}.pinCode`)}
                  />
                  {addressErrors?.pinCode && (
                    <p id={`pin-error-${index}`} className={styles.error} role="alert">
                      {addressErrors.pinCode.message}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                >
                  Remove address
                </button>
              </div>
            );
          })}

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => append({ city: '', state: '', pinCode: '' })}
          >
            Add address
          </button>
        </fieldset>

        <div className={styles.actions}>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : 'Save profile'}
          </button>
        </div>
      </form>

      {submittedProfile.name && (
        <aside className={styles.review} aria-labelledby="review-heading">
          <h3 id="review-heading">Review summary</h3>
          <p>
            <strong>Name:</strong> {submittedProfile.name}
          </p>
          <p>
            <strong>Email:</strong> {submittedProfile.email}
          </p>
          <p>
            <strong>Mobile:</strong> {submittedProfile.mobile}
          </p>
          <p>
            <strong>ID:</strong> ****{submittedProfile.maskedId}
          </p>
        </aside>
      )}
    </section>
  );
}
