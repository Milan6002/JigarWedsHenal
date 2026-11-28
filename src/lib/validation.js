/**
 * Form validation helpers for RSVP submissions (bilingual error support)
 */

export function validateEmail(email) {
  if (!email) return false
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(String(email).trim())
}

export function validatePhone(phone) {
  if (!phone) return false
  const cleaned = String(phone).replace(/[\s\-()]/g, '')
  return cleaned.length >= 7 && cleaned.length <= 16 && /^\+?[0-9]+$/.test(cleaned)
}

export function validateRsvpForm(formData, lang = 'gu') {
  const errors = {}
  const isGu = lang === 'gu'

  const trimmedName = (formData.guest_name || '').trim()
  if (!trimmedName) {
    errors.guest_name = isGu
      ? 'કૃપા કરીને આપનું પૂરું નામ લખો.'
      : 'Please provide your full name.'
  } else if (trimmedName.length > 100) {
    errors.guest_name = isGu
      ? 'નામ ૧૦૦ અક્ષરોથી ઓછું હોવું જોઈએ.'
      : 'Name must be 100 characters or less.'
  }

  const hasEmail = Boolean(formData.email && formData.email.trim())
  const hasPhone = Boolean(formData.phone && formData.phone.trim())

  if (!hasEmail && !hasPhone) {
    errors.contact = isGu
      ? 'કૃપા કરીને મોબાઈલ નંબર અથવા ઈમેલ એડ્રેસ આપો.'
      : 'Please provide either a mobile number or an email address.'
  } else {
    if (hasEmail && !validateEmail(formData.email.trim())) {
      errors.email = isGu
        ? 'કૃપા કરીને માન્ય ઈમેલ એડ્રેસ લખો.'
        : 'Please enter a valid email address.'
    }
    if (hasPhone && !validatePhone(formData.phone.trim())) {
      errors.phone = isGu
        ? 'કૃપા કરીને માન્ય મોબાઈલ નંબર લખો.'
        : 'Please enter a valid phone number.'
    }
  }

  if (!formData.attendance || !['joyfully-accept', 'regretfully-decline'].includes(formData.attendance)) {
    errors.attendance = isGu
      ? 'કૃપા કરીને આપની ઉપસ્થિતિ પસંદ કરો.'
      : 'Please select whether you will be joining us.'
  }

  const guestCount = parseInt(formData.guest_count, 10)
  if (formData.attendance === 'joyfully-accept') {
    if (Number.isNaN(guestCount) || guestCount < 1 || guestCount > 15) {
      errors.guest_count = isGu
        ? 'કૃપા કરીને મહેમાનોની માન્ય સંખ્યા (૧ થી ૧૫) પસંદ કરો.'
        : 'Please select a valid guest count (1 to 15).'
    }
  }

  if (formData.message && formData.message.length > 1000) {
    errors.message = isGu
      ? 'સંદેશ ૧૦૦૦ અક્ષરોથી ઓછો હોવો જોઈએ.'
      : 'Message must be 1,000 characters or less.'
  }

  if (formData.website_url && formData.website_url.trim().length > 0) {
    errors.spam = 'Bot submission detected.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
