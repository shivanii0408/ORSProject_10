package com.rays.service;

import com.rays.common.UserContext;
import com.rays.dto.CourseDTO;


public interface CourseServiceInt {

    public long add(CourseDTO dto, UserContext userContext);

    public void update(CourseDTO dto, UserContext userContext);

}