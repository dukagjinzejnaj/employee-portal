import { StyleSheet } from '@react-pdf/renderer';

// Design for the PDF document
const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#0F172A',
    fontSize: 12,
    color: '#E3E9F4',
    fontFamily: 'Helvetica',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },

  container: {
    width: '100%',
    maxWidth: 500
  },

  title: {
    fontSize: 22,
    marginBottom: 12,
    color: '#E3E9F4',
    textAlign: 'left',
    letterSpacing: 0.5
  },

  meta: {
    marginBottom: 18,
    fontSize: 11,
    opacity: 0.8,
    textAlign: 'left'
  },

  section: {
    marginBottom: 14
  },

  text: {
    lineHeight: 1.6,
    textAlign: 'left',
    color: '#E3E9F4'
  },

  card: {
    padding: 20,
    borderRadius: 8,
    border: '1px solid #1E293B',
    backgroundColor: '#111827'
  },
});

export default styles;