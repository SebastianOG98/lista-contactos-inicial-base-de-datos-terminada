import fetchService from "./fetchService.js";

const API_URL = "http://localhost:3000/contacts";

/**
 * @typedef {Object} Contact
 * @property {string} id - El identificador del contacto
 * @property {string} name - El nombre del contacto
 * @property {string} phone - El numero telefonico del contacto
 */

/**
 * @type {Contact[]}
 */
let contacts = [];

/**
 * Crea un contacto en el array
 * @param {Object} payload - La data para crear el contacto
 * @param {Contact['name']} payload.name - El nombre del contacto
 * @param {Contact['phone']} payload.phone - El telefono del contacto
 * @returns {Promise<Contact>} El contacto creado
 */
const addOne = async (payload) => {
  const { data: newContact } = await fetchService.post(API_URL, payload);
  contacts = contacts.concat(newContact);
  return newContact;
};

/**
 * Borra un contacto filtrando por el id.
 * @param {Contact['id']} id - El id del contacto a eliminar
 * @returns {Promise<Contact>} El contacto eliminado.
 */
const deleteOneById = async (id) => {
  await fetchService.del(`${API_URL}/${id}`);
  const contactToDelete = contacts.find((contact) => contact.id === id);
  contacts = contacts.filter((contact) => contact.id !== id);
  return contactToDelete;
};

/**
 * Actualiza un contacto mediante el id.
 * @param {Contact['id']} id - El id del contacto
 * @param {Object} payload
 * @param {Contact['name']} payload.name - El nombre del contacto
 * @param {Contact['phone']} payload.phone - El telefono del contacto
 * @returns {Promise<Contact>} El contacto creado
 *
 */
const updateOneById = async (id, payload) => {
  const contactUpdated = await fetchService.put(`${API_URL}/${id}`, payload);
  contacts = contacts.map((contact) =>
    contact.id === id ? contactUpdated : contact,
  );
  return contactUpdated;
};

/**
 * Obtiene los contactos del servidor y actualiza los contactos en memoria
 * @returns {Promise<Contact[]>} Los contactos
 */
const setContactsFromServer = async () => {
  const { data } = await fetchService.get(API_URL);
  contacts = data;
  return data;
};

const contactService = {
  addOne,
  deleteOneById,
  updateOneById,
  setContactsFromServer,
};
export default contactService;
