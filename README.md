# East Africa Phone Validator 20260624

A lightweight JavaScript utility to validate and format phone numbers for Kenya, Tanzania, Uganda, and Rwanda.

## Installation
```bash
npm install east-africa-validator-20260624
```

## Usage

```javascript
const validator = require('./index');

// Validation
validator.isValid('0712345678', 'KE'); // true
validator.isValid('255712345678', 'TZ'); // true

// Detection
const info = validator.detectCountry('256700112233'); 
// { iso: 'UG', name: 'Uganda', code: '256', ... }

// Formatting
validator.format('0712345678', 'KE', 'E164'); // +254712345678
validator.format('712345678', 'KE', 'LOCAL'); // 0712345678
```

## Supported Countries
- Kenya (KE)
- Tanzania (TZ)
- Uganda (UG)
- Rwanda (RW)