import { fireEvent, render, screen } from '@testing-library/react';
import PortfolioBlog from './PortfolioBlog';

test('mobile menu opens and closes after choosing a page', () => {
  render(<PortfolioBlog />);
  const toggle = screen.getByRole('button', { name: /toggle navigation/i });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('link', { name: 'Blog' }));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('contact form opens an email draft and keeps the text', () => {
  const original = window.location;
  delete window.location;
  window.location = { assign: jest.fn() };
  render(<PortfolioBlog />);
  const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  type('Name', 'A');
  type('Email', 'a@example.com');
  type('Subject', 'Hello');
  type('Message', 'Hi & bye');
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
  expect(window.location.assign).toHaveBeenCalledWith(expect.stringContaining('subject=Hello'));
  expect(window.location.assign).toHaveBeenCalledWith(expect.stringContaining('Hi%20%26%20bye'));
  expect(screen.getByLabelText('Message')).toHaveValue('Hi & bye');
  window.location = original;
});
