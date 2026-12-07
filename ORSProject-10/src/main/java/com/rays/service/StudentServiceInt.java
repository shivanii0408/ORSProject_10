package com.rays.service;

import com.rays.common.UserContext;

import com.rays.dto.StudentDTO;


public interface StudentServiceInt {

    public long add(StudentDTO dto, UserContext userContext);

    public void update(StudentDTO dto, UserContext userContext);

}