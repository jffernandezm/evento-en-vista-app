# Architecture rules
- Capture authentication callback metadata in a shared module before asynchronous URL consumption; route recovery callbacks globally so links landing on the home page still open the password form.
- Do not remove authentication callback credentials until the Supabase client has finished establishing and validating the session; early URL cleanup can invalidate recovery.