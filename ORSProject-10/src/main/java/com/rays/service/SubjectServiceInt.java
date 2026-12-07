package com.rays.service;

import com.rays.common.UserContext;

import com.rays.dto.StudentDTO;
import com.rays.dto.SubjectDTO;


public interface SubjectServiceInt {

    public long add(SubjectDTO dto, UserContext userContext);

    public void update(SubjectDTO dto, UserContext userContext);

}