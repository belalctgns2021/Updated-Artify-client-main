import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ServerStatus = () => {
  const [status, setStatus] = useState('checking');
  const [serverUrl, setServerUrl] = useState('');

  useEffect(() =>