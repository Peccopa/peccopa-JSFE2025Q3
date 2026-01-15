const UI_TEXT = {
  BUTTONS: {
    START: 'Start',
    LOGIN: 'Login',
    LOGOUT: 'Logout',
    CHECK: 'Check',
    CONTINUE: 'Continue',
    AUTO_COMPLETE: 'Auto-Complete',
  },
  PAGES: {
    LOGIN: 'Login',
    START: 'Start',
    GAME: 'Game',
  },
  ERRORS: {
    REQUIRED: 'This field is required',
    INVALID_FORMAT:
      'Must start with an uppercase letter and contain only Latin letters and hyphens',
    MIN_LENGTH: (min: number, current: number) =>
      `Must be at least ${min} characters long. You entered only ${current}.`,
  },
};

export default UI_TEXT;
