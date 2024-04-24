import moment from 'moment';

export const DATE_TIME_FORMAT_PATTERN = 'DD/MM/YYYY hh:mm A';
export const convertNumberDateToString = (dateNumber: number) =>
  moment(dateNumber).format(DATE_TIME_FORMAT_PATTERN);
