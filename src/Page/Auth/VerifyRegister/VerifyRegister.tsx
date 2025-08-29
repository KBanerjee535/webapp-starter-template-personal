import { useMutation } from '@apollo/client'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import queryString from 'query-string';

import { VERIFY_SIGN_UP_MUTATION } from 'graphql/auth/verify-signup.mutation'
import { useLocation, useNavigate } from 'react-router-dom'
import routes from 'Lib/Routes/Routes'


export default function VerifyRegister () {
  const location = useLocation();
  const [isFirstRender, setIsFirstRender] = useState<Boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const [verifySignUpAction, { loading }] = useMutation(VERIFY_SIGN_UP_MUTATION, {
    onCompleted: () => {
      toast.success('Account verified. Please login');
      navigate(routes.login.path);
    }, onError: (error) => {
      setErrorMessage(error.message);
    }
  })

  useEffect(() => {
    const queryObj: { token?: string } = queryString.parse(location.search);
    if (location.search && isFirstRender) {
      if (queryObj.token) {
        verifySignUpAction({ variables: { verifyEmailInput: { token: queryObj.token } } });
      }
    }
  }, [isFirstRender]);

  useEffect(() => {
    if (!isFirstRender) {
      setIsFirstRender(true);
    }
  }, []);

  

  return (
    <div>
      {loading && <div>Verifying...</div>}
      {errorMessage && <div>{errorMessage}</div>}

    </div>
  )
}

